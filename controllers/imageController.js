const { ObjectId } = require('mongodb');
const pool = require('../db');
const mongodb = require('mongodb');
const mongoClient = mongodb.MongoClient;
const url = 'mongodb+srv://XFusional:cc1ss7abcX@blogcluster.dvlp2.mongodb.net/JSPortfolioImages?retryWrites=true&w=majority'

const imagePost = async (req, res) => {
    try {
        // Step 1: Call imagePost to handle file upload and get the imageId
        const file = req.file;
        if (!file) {
            return res.status(400).json({ message: 'No file uploaded for image' });
        }

        const { originalname, buffer, mimetype } = file;

        const client = await mongoClient.connect(url);
        const db = client.db('JSPortfolioImages');
        const bucket = new mongodb.GridFSBucket(db, { bucketName: 'files' });

        console.log('Database connection established and GridFSBucket created');

        const uploadStream = bucket.openUploadStream(originalname, { contentType: mimetype });

        // Wrap uploadStream events in a Promise to handle asynchronous behavior
        const imageId = await new Promise((resolve, reject) => {
            uploadStream.on('finish', () => {
                console.log('File upload complete');
                resolve(uploadStream.id.toString()); // Convert imageId to string
                client.close();
            });

            uploadStream.on('error', (error) => {
                console.error('Error during file upload:', error);
                reject(error); // Reject with the error
                client.close();
            });

            console.log('Starting file upload...');
            uploadStream.end(buffer);
            console.log('File upload finished.');
        });

        res.json(imageId);
    } catch (err) {
        console.error('Error in newsPost:', err);
        res.status(500).json({ message: 'Server error', error: err });
    }
};

const imageGetOne = async (req, res) => {
    try {
        const imageId = req.params.id; // Assuming user ID is passed as a route parameter

        // Step 1: Connect to MongoDB and retrieve the file from GridFS
        const client = await mongoClient.connect(url, { useUnifiedTopology: true });
        const db = client.db('JSPortfolioImages');
        const bucket = new mongodb.GridFSBucket(db, { bucketName: 'files' });
        
        // Find the file by its cleaned ID
        const files = await bucket.find({ _id: new ObjectId(imageId) }).toArray();
        
        if (!files || files.length === 0) {
            return res.status(404).send({ message: 'File not found' });
        }
        
        const file = files[0];
        res.set('Content-Type', file.contentType);
        bucket.openDownloadStream(file._id).pipe(res);

    } catch (error) {
        console.log(error);
        res.status(500).send({ message: 'Error retrieving file' });
    }
};

const imageUpdate = async (req, res) => {
    try {
        const imageId = req.params.id;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        if (!ObjectId.isValid(imageId)) {
            return res.status(400).json({ message: 'Invalid image ID' });
        }

        const client = await mongoClient.connect(url, { useUnifiedTopology: true });
        const db = client.db('JSPortfolioImages');
        const bucket = new mongodb.GridFSBucket(db, { bucketName: 'files' });

        // Check if the old image exists
        const files = await bucket.find({ _id: new ObjectId(imageId) }).toArray();
        if (files.length === 0) {
            await client.close();
            return res.status(404).json({ message: 'Original file not found' });
        }

        // Delete the old image
        await bucket.delete(new ObjectId(imageId));

        // Upload the new image
        const { originalname, buffer, mimetype } = file;

        const newImageId = await new Promise((resolve, reject) => {
            const uploadStream = bucket.openUploadStream(originalname, { contentType: mimetype });

            uploadStream.on('finish', () => {
                console.log('File upload complete');
                resolve(uploadStream.id.toString());
            });

            uploadStream.on('error', (error) => {
                console.error('Error during file upload:', error);
                reject(error);
            });

            uploadStream.end(buffer);
        });

        await client.close();

        res.status(200).json({
            message: 'Image updated successfully',
            newImageId
        });
    } catch (err) {
        console.error('Error in imageUpdate:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const imageDelete = async (req, res) => {
    try {
        const imageId = req.params.id;

        if (!ObjectId.isValid(imageId)) {
            return res.status(400).json({ message: 'Invalid image ID' });
        }

        const client = await mongoClient.connect(url, { useUnifiedTopology: true });
        const db = client.db('JSPortfolioImages');
        const bucket = new mongodb.GridFSBucket(db, { bucketName: 'files' });

        // Check if the file exists
        const files = await bucket.find({ _id: new ObjectId(imageId) }).toArray();
        if (!files || files.length === 0) {
            await client.close();
            return res.status(404).json({ message: 'File not found' });
        }

        // Delete the file from GridFS
        await bucket.delete(new ObjectId(imageId));

        await client.close();
        res.status(200).json({ message: 'File deleted successfully', imageId });
    } catch (error) {
        console.error('Error deleting image:', error);
        res.status(500).json({ message: 'Error deleting image', error: error.message });
    }
};

module.exports = {
    imagePost,
    imageGetOne,
    imageUpdate,
    imageDelete
}
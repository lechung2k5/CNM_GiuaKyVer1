require('dotenv').config();
const AWS = require('aws-sdk');

AWS.config.update({
    region: process.env.S3_REGION || process.env.AWS_REGION || 'ap-southeast-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const s3 = new AWS.S3();
const dynamodb = new AWS.DynamoDB.DocumentClient({ region: process.env.AWS_REGION || 'ap-southeast-1' });

function randomString(length) {
    return Math.random().toString(36).substring(2, length + 2);
}

const uploadFile = async (file) => {
    if (!file) return '';
    const filePath = `${randomString(4)}-${Date.now()}-${file.originalname}`;
    const uploadParams = {
        Bucket: process.env.S3_BUCKET_NAME,
        Body: file.buffer,
        Key: filePath,
        ContentType: file.mimetype
    };
    try {
        await s3.upload(uploadParams).promise();
        return `https://${process.env.S3_BUCKET_NAME}.s3.${AWS.config.region}.amazonaws.com/${filePath}`;
    } catch (error) {
        console.error('Error uploading to S3', error);
        throw error;
    }
};

module.exports = { s3, dynamodb, uploadFile };
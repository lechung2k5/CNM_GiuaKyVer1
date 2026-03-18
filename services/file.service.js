const { s3 } = require('../utils/aws-helper');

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
        return `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION || 'ap-southeast-1'}.amazonaws.com/${filePath}`;
    } catch (error) {
        console.error('Error uploading to S3', error);
        throw error;
    }
};

module.exports = { uploadFile };
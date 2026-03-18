const { dynamodb } = require('../utils/aws-helper');
const { v4: uuidv4 } = require('uuid');
const tableName = 'Movies';

const MoviesModel = {
    create: async (data) => {
        const id = data.id || uuidv4();
        const params = {
            TableName: tableName,
            Item: { id, ...data },
        };
        await dynamodb.put(params).promise();
        return { id, ...data };
    },
    getAll: async () => {
        const params = { TableName: tableName };
        const data = await dynamodb.scan(params).promise();
        return data.Items;
    },
    getOne: async (id) => {
        const params = {
            TableName: tableName,
            KeyConditionExpression: 'id = :id',
            ExpressionAttributeValues: { ':id': id },
        };
        const data = await dynamodb.query(params).promise();
        return data.Items[0];
    },
    update: async (id, name, data) => {
        const params = {
            TableName: tableName,
            Key: { id, name }, // Update this composite key if needed
            UpdateExpression: 'set #d = :director, #ry = :releaseYear, #ra = :rating, #p = :poster',
            ExpressionAttributeNames: {
                '#d': 'director',
                '#ry': 'releaseYear',
                '#ra': 'rating',
                '#p': 'poster'
            },
            ExpressionAttributeValues: {
                ":director": data.director || "",
                ":releaseYear": data.releaseYear || "",
                ":rating": data.rating || "",
                ":poster": data.poster || "",

            },
            ReturnValues: 'ALL_NEW'
        };
        const result = await dynamodb.update(params).promise();
        return result.Attributes;
    },
    delete: async (id, name) => {
        const params = {
            TableName: tableName,
            Key: { id, name }, // Composite key
        };
        await dynamodb.delete(params).promise();
        return { id };
    }
};
module.exports = MoviesModel;
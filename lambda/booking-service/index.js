const AWS = require("aws-sdk");
const dynamodb = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {

  const { rideId, userId } = event;

  const ride = await dynamodb.get({
    TableName: "Rides",
    Key: { id: rideId }
  }).promise();

  if (!ride.Item || ride.Item.availableSeats <= 0) {
    throw new Error("Ride full");
  }

  const booking = {
    id: Date.now().toString(),
    rideId,
    userId,
    status: "CONFIRMED"
  };

  await dynamodb.put({
    TableName: "Bookings",
    Item: booking
  }).promise();

  await dynamodb.update({
    TableName: "Rides",
    Key: { id: rideId },
    UpdateExpression: "SET availableSeats = availableSeats - :s",
    ExpressionAttributeValues: {
      ":s": 1
    }
  }).promise();

  return booking;
};

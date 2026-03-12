import { util } from '@aws-appsync/utils';

export function request(ctx) {

  const ride = {
    id: util.autoId(),
    driverId: ctx.identity?.sub ?? "driver-demo",
    source: ctx.args.source,
    destination: ctx.args.destination,
    availableSeats: ctx.args.seats
  };

  return {
    operation: "PutItem",
    key: util.dynamodb.toMapValues({ id: ride.id }),
    attributeValues: util.dynamodb.toMapValues(ride)
  };
}

export function response(ctx) {
  return ctx.result;
}

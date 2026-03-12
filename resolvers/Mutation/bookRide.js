export function request(ctx) {
  return {
    operation: "Invoke",
    payload: {
      rideId: ctx.args.rideId,
      userId: ctx.identity?.sub ?? "user-demo"
    }
  };
}

export function response(ctx) {
  return ctx.result;
}

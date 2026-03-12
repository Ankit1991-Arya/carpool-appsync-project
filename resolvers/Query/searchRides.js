import { util } from '@aws-appsync/utils';

export function request(ctx) {
  return {
    operation: "Scan",
    filter: {
      expression: "source = :s AND destination = :d",
      expressionValues: util.dynamodb.toMapValues({
        ":s": ctx.args.source,
        ":d": ctx.args.destination
      })
    }
  };
}

export function response(ctx) {
  return ctx.result.items;
}

import { context } from '@opentelemetry/api';
import { getRPCMetadata, RPCType } from "@opentelemetry/core";
import { PrometheusExporter } from '@opentelemetry/exporter-prometheus';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { NodeSDK } from "@opentelemetry/sdk-node";

const exporter = new PrometheusExporter();

new NodeSDK({
  metricReader: exporter,
  instrumentations: [new HttpInstrumentation({
    requestHook: (span, request) => {
      const route = (request)?.url;

      if (route) {
        const rpcMetadata = getRPCMetadata(context.active());
        if (rpcMetadata && rpcMetadata?.type === RPCType.HTTP) {
          rpcMetadata.route = route;
        }
      }
    },
  })]
}
).start();
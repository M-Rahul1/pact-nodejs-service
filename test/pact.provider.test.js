const { Verifier } = require("@pact-foundation/pact");
const { server } = require("../server");

describe("Pact Provider Verification", () => {
  const PORT = process.env.PORT || 3000;

  afterAll(() => server.close());

  it("validates the expectations of JavaConsumer", async () => {
    const opts = {
      provider: "NodeProvider",
      providerBaseUrl: `http://localhost:${PORT}`,
      pactBrokerUrl: process.env.PACT_BROKER_BASE_URL,
      pactBrokerUsername: process.env.PACT_BROKER_USERNAME,
      pactBrokerPassword: process.env.PACT_BROKER_PASSWORD,
      consumerVersionSelectors: [
        { latest: true },
        { deployed: true },
        { mainBranch: true },
      ],
      enablePending: true,
      stateHandlers: {
        "users exist": async () => Promise.resolve(),
        "user with id 1 exists": async () => Promise.resolve(),
        "user with id 999 does not exist": async () => Promise.resolve(),
        "no specific state required": async () => Promise.resolve(),
        "users exist and valid token provided": async () => Promise.resolve(),
        "user with id 1 exists and valid token provided": async () =>
          Promise.resolve(),
        "no token provided": async () => Promise.resolve(),
        "invalid token provided": async () => Promise.resolve(),
      },
      logLevel: "INFO",
      providerVersion: process.env.APP_VERSION || "1.0.0",
      providerVersionBranch: process.env.GIT_BRANCH || "main",
      publishVerificationResult: process.env.PUBLISH_VERIFICATION === "true",
    };

    const output = await new Verifier(opts).verifyProvider();
    console.log("Pact Verification Complete!");
    console.log(output);
  });
});

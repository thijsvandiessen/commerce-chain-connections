import { CommercetoolsAgentEssentials } from "@commercetools/agent-essentials/ai-sdk";
import { tool } from "@langchain/core/tools";
import dotenv from "dotenv";
import { randomUUID } from "node:crypto";

dotenv.config({ quiet: true });

const toolkit = new CommercetoolsAgentEssentials({
  clientId: process.env.CTP_CLIENT_ID!,
  clientSecret: process.env.CTP_CLIENT_SECRET!,
  projectKey: process.env.CTP_PROJECT_KEY!,
  authUrl: process.env.CTP_AUTH_URL!,
  apiUrl: process.env.CTP_API_URL!,
  configuration: {
    actions: {
      "business-unit": { read: true },
      products: { read: true },
      project: { read: true },
      "product-search": { read: true },
      category: { read: true },
      "product-selection": { read: true },
      order: { read: true },
      cart: { read: true },
      customer: { read: true },
      "customer-group": { read: true },
      "standalone-price": { read: true },
      "product-discount": { read: true },
      "cart-discount": { read: true },
      "discount-code": { read: true },
      "product-type": { read: true },
      bulk: { read: true },
      inventory: { read: true },
      store: { read: true },
    },
    context: {
      customerId: undefined,
      storeKey: undefined,
      distributionChannelId: undefined,
      supplyChannelId: undefined,
      isAdmin: false,
      cartId: undefined,
      businessUnitKey: undefined,
    },
  },
});

const commercetoolsTools = Object.entries(toolkit.getTools()).map(
  ([name, essential]) =>
    tool(
      async (input) => {
        if (
          essential &&
          "execute" in essential &&
          typeof essential.execute === "function"
        ) {
          return await essential.execute(input, {
            toolCallId: randomUUID(),
            messages: [
              {
                role: "system",
                content: name,
              },
            ],
          });
        }
      },
      {
        name,
        description: essential.description,
        schema: essential.parameters,
      }
    )
);

const tools = commercetoolsTools;

export { tools };

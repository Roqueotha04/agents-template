import type { AgentContext } from "../agent-context";
import { buildCheckStockTool } from "./check-stock-tool";
import { buildCreateOrderTool } from "./create-order-tool";
import { buildHandoffTool } from "./handoff-tool";
import { buildIdentifyCustomerTool } from "./identify-customer-tool";
import { buildLookupOrderTool } from "./lookup-order-tool";
import { buildModifyOrderTool } from "./modify-order-tool";
import { buildRegisterCustomerTool } from "./register-customer-tool";
import { buildSearchFaqTool } from "./search-faq-tool";
import { buildViewCatalogTool } from "./view-catalog-tool";

export function buildAgentTools(context: AgentContext) {
  return [
    buildSearchFaqTool(),
    buildViewCatalogTool(),
    buildCheckStockTool(),
    buildIdentifyCustomerTool(context),
    buildRegisterCustomerTool(context),
    buildCreateOrderTool(context),
    buildLookupOrderTool(context),
    buildModifyOrderTool(context),
    buildHandoffTool(context),
  ];
}

import type { EditableSiteState } from "@/domain/church-service-event";
import { defaultSiteContent } from "./default-site-content";
export const defaultEditableSiteState: EditableSiteState = {
  content: defaultSiteContent,
  events: [],
  subscribers: [],
};

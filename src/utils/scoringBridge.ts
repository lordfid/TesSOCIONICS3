import { aggregateElementChannels, getMatchedProfile } from "../calculateSocionicsResult";

export function aggregateElementChannelsByResult(answers: Record<string, number>) {
  return aggregateElementChannels(answers);
}

import { INDEXNOW_HOST, submitIndexNow } from "../lib/indexnow.mjs";

const coreUrls = [
  `https://${INDEXNOW_HOST}/`,
  `https://${INDEXNOW_HOST}/connections-hint-today`,
  `https://${INDEXNOW_HOST}/connections-hint-yesterday`,
  `https://${INDEXNOW_HOST}/connections-practice`,
  `https://${INDEXNOW_HOST}/connections-unlimited`,
  `https://${INDEXNOW_HOST}/connections-printable`,
  `https://${INDEXNOW_HOST}/connections-solver`,
  `https://${INDEXNOW_HOST}/connections-categories`,
  `https://${INDEXNOW_HOST}/connections-sports-edition`,
  `https://${INDEXNOW_HOST}/connections-word-finder`,
  `https://${INDEXNOW_HOST}/most-common-connections-words`,
  `https://${INDEXNOW_HOST}/guides/category-types`,
  `https://${INDEXNOW_HOST}/how-to-play-connections`,
  `https://${INDEXNOW_HOST}/connections-hint`,
];

const extraUrls = process.argv
  .slice(2)
  .map((arg) => (arg.startsWith("http") ? arg : `https://${INDEXNOW_HOST}${arg.startsWith("/") ? arg : `/${arg}`}`));

const targets = extraUrls.length > 0 ? extraUrls : coreUrls;
const result = await submitIndexNow(targets);
console.log("IndexNow result:", JSON.stringify(result));
if (!result.ok) process.exitCode = 1;

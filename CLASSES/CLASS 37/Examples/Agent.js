const useAgent = navigator.userAgent;
console.log("User Agent:", useAgent);

const browserRegex = /(?:Firefox|Chrome|Safari|Edge)\/([\d.]+)/;
const match = useAgent.match(browserRegex);

if (match && match.length >= 2) {
  const browName = match[0].split("/")[0];
  const browsVer = match[1];
  console.log("Browser Name:", browName);
  console.log("Browser Version:", browsVer);
} else {
  console.log("Browser not:");
}
const userAgentData = navigator.userAgentData;
console.log(userAgentData);
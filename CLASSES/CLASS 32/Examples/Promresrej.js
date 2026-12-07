const resolveProm=Promise.resolve("Resolved Value");
const rejectedProm=Promise.reject("Reason for rejection");
resolveProm
.then(result=> console.log("Resolved:",result))
.catch(error=>console.error("Rejected:",error)
);

rejectedProm
.then(result=> console.log("Resolved:",result))
.catch(error=>console.error("Rejected:",error)
);
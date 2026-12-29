const { AS_OF } = require("../data/dossiers");

module.exports.AS_OF_LABEL = new Date(AS_OF).toLocaleDateString("nl-NL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

module.exports.getDossierPath = ({ id }) => `/dossiers/${id}/`;

const destination = document.querySelector("#destination");
const target = new URL(destination.href);
const legacyService = location.hash.slice(1).toLowerCase();
const serviceSections = {
  pedicure: "pedicure",
  manicure: "manicure",
  nailcare: "manicure",
  "nail-enhancement": "nail-enhancement",
  tinting: "tinting",
  waxing: "waxing",
  additional: "additional",
};
if (target.hash === "#menu-services" && Object.hasOwn(serviceSections, legacyService)) {
  target.hash = serviceSections[legacyService];
}
location.replace(target.href);

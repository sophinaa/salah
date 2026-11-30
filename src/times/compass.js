/** Only north-referenced readings can point to the qibla. */
export function compassHeading(event, screenAngle = 0) {
  let heading = null;
  if (Number.isFinite(event.webkitCompassHeading) && event.webkitCompassHeading >= 0) {
    if (Number.isFinite(event.webkitCompassAccuracy) && event.webkitCompassAccuracy < 0) return null;
    heading = event.webkitCompassHeading;
  } else if ((event.absolute || event.type === 'deviceorientationabsolute') && Number.isFinite(event.alpha)) {
    heading = 360 - event.alpha;
  }
  return heading == null ? null : ((heading + screenAngle) % 360 + 360) % 360;
}

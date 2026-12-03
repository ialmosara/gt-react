import { getPhoto } from '../content/index.js';

/**
 * A styled stand-in for real photography. Renders a duotone gradient panel
 * with a small caption (e.g. "Photo — mentoring session, Philippines") so
 * anyone reviewing the site can see exactly what image belongs there.
 *
 * Pass `slot` (a path into content/photos.json) so the team can upload the
 * photo through Pages CMS, or pass `src` directly. Either way this renders an actual <img> instead, inside the same `.photo`
 * container — so aspect ratio, rounding, and caption styling still apply.
 */
export default function PhotoPlaceholder({ src, slot, label, aria, className = '', style }) {
  const uploaded = slot ? getPhoto(slot) : undefined;
  const image = uploaded || src;
  // The label describes the photo that is still needed, so hide it once uploaded.
  const caption = uploaded ? undefined : label;
  return (
    <div className={`photo ${image ? 'has-image' : ''} ${className}`} style={style}>
      {image ? (
        <img src={image} alt={aria || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <span role="img" aria-label={aria || label || 'Photo placeholder'} style={{ display: 'block', width: '100%', height: '100%' }} />
      )}
      {caption && <span className="tag">{caption}</span>}
    </div>
  );
}

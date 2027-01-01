import type { Project } from '@/content/types';

const motion = '[transition:transform_.72s_cubic-bezier(.15,.7,.15,1)]';
const zoom = 'group-has-[[data-project-link]:hover]/tile:transform-[scale(1.045)]';
const phone =
  'absolute block overflow-hidden outline-1 outline-[#54565c] [transition:transform_.7s_cubic-bezier(.18,.65,.22,1)] ';
const parkingPhone =
  phone +
  'w-[20cqw] border-[.44cqw] border-[#131417] rounded-[2.75cqw] shadow-[0_0_0_2px_#9396a0,.5cqw_.95cqw_2cqw_#263d6940] bg-white down-1070:w-[22cqw] down-950:w-[24cqw] down-660:w-[36cqw] down-660:rounded-[4.6cqw] down-660:border-[.72cqw] ';
const parking = [
  'left-[7%] top-[24%] transform-[rotate(-11deg)] down-1070:left-[6%] down-950:left-[3%] mid-card:left-[8%] down-660:left-[7%] down-660:top-[26%] group-has-[[data-project-link]:hover]/tile:transform-[translate(-6%,-4%)_rotate(-14deg)]',
  'left-[35%] top-[12%] z-[1] transform-[translateY(-3%)_rotate(-1deg)] down-950:left-[32%] down-950:top-[16%] mid-card:left-[36%] down-660:top-[13%] group-has-[[data-project-link]:hover]/tile:transform-[translateY(-6%)]',
  'left-[63%] top-[21%] transform-[rotate(10deg)] down-950:left-[59%] down-950:top-[24%] mid-card:left-[63%] down-660:left-[57%] down-660:top-[25%] group-has-[[data-project-link]:hover]/tile:transform-[translate(6%,-4%)_rotate(14deg)]',
];
export function Artwork({ project }: { project: Project }) {
  const { art } = project;
  if (art.kind === 'phones') {
    return (
      <span className="absolute inset-0 block">
        {art.images.map((image, i) => (
          <span key={image} className={parkingPhone + parking[i]}>
            <img
              className={'w-full object-cover ' + motion}
              src={'/assets/' + image}
              alt=""
              fetchPriority={i === 1 ? 'high' : 'auto'}
            />
          </span>
        ))}
      </span>
    );
  }
  if (art.kind === 'keyboard')
    return (
      <span className="overflow-hidden h-full aspect-square block absolute left-1/2 top-0 transform-[translateX(-50%)]">
        <img
          className={
            'absolute top-0 -left-[11.5%] w-auto max-w-none h-full origin-[32%_center] object-cover ' +
            motion +
            ' ' +
            zoom
          }
          loading="lazy"
          src={'/assets/' + art.src}
          alt=""
        />
      </span>
    );
  return (
    <img
      className={
        'absolute object-cover ' +
        motion +
        ' ' +
        'inset-0 size-full ' +
        (art.kind === 'game' ? 'object-[28%_center] down-660:object-center' : zoom)
      }
      loading="lazy"
      alt=""
      src={'/assets/' + art.src}
    />
  );
}

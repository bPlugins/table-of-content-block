import { useBlockProps } from '@wordpress/block-editor';
import { generateCSS } from '../../../../bpl-tools/Advanced/generateCSS';
import { useHeadingDetect } from '../hooks/useHeadingDetect';
import { cleanCSSValues } from '../../utils/functions';
import Settings from './Settings/Settings';
import List from './TableContents/List';
import TableContents from './TableContents/TableContents';
import Timeline from './TableContents/Timeline';

// A click on a heading's link scrolls the canvas to that heading
const scrollToHeading = e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  e.preventDefault();
  link.ownerDocument.getElementById(link.getAttribute('href').slice(1))?.parentElement?.scrollIntoView({ behavior: 'smooth' });
};

const Edit = props => {
  const { attributes, setAttributes, clientId } = props;
  const { minimize } = attributes;
  // eslint-disable-next-line no-unused-vars
  const { theme, advanced } = attributes;
  const headings = useHeadingDetect();
  const id = `block-${clientId}`;
  return (
    <>
      <Settings {...{ attributes, setAttributes }} />

      <div {...useBlockProps({ onClick: scrollToHeading })} >
        <style dangerouslySetInnerHTML={{ __html: `${generateCSS(id, { ...cleanCSSValues(advanced), css: advanced?.css }, true)}` }} ></style>
        <div>
          {/* <TableContents key={minimize.toggle + headings + advanced?.animation?.type} setAttributes={setAttributes} attributes={attributes} id={id} /> */}
          {(() => {
            switch (theme) {
              // case "slide":
              //   return <Slide attributes={attributes} setAttributes={setAttributes} id={id} key={headings} />;
              case "timeline":
                return <Timeline attributes={attributes} setAttributes={setAttributes} id={id} key={headings} />;
              case "list":
                return <List attributes={attributes} setAttributes={setAttributes} id={id} key={headings} />;
              default:
                return <TableContents key={minimize.toggle + headings + advanced?.animation?.type} setAttributes={setAttributes} attributes={attributes} id={id} />;
            }
          })()}
        </div>
      </div>
    </>
  );
}
export default Edit;
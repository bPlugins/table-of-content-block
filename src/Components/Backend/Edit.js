import { useBlockProps } from '@wordpress/block-editor';
import { useHeadingDetect } from '../hooks/useHeadingDetect';
import generateCSS from '../../utils/generateCSS';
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
  const { minimize, theme, advanced } = attributes;
  const headings = useHeadingDetect();
  const id = `block-${clientId}`;
  return (
    <>
      <Settings {...{ attributes, setAttributes }} />

      <div {...useBlockProps({ onClick: scrollToHeading })} >
        <style dangerouslySetInnerHTML={{ __html: `${generateCSS(id,advanced, true)}` }} ></style>
        <div>
          {(() => {
            switch (theme) {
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
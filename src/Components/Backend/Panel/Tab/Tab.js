export const Tab = (props) => {
  const { options, onChange = () => { }, value, paddingY = 4, paddingX = 0, borderColor = "#146EF5", hoverColor = "#fff", hoverBg = "#3582f6ff", activeBg = "#146EF5", activeColor = "#fff", style, className } = props;
  const id = Math.floor(Math.random() * 99999999);
  return (
    <div>
      <style>
        {`
          #bpl-tab-${id}.bpl-tab {
            display: flex;
            justify-content: space-between;
            border: 1px solid ${borderColor};
            margin:8px 0px;
          }
          #bpl-tab-${id} .dynamic-${id}.isActive {
            background: ${activeBg};
            color: ${activeColor};
          }
          #bpl-tab-${id} .dynamic-${id}.single-bpl-tab {
            display: flex;
            width: 100%;
            justify-content: center;
            transition: background 0.2s ease-in-out;
            cursor: pointer;
            white-space:nowrap;
            border-right: 1px solid ${borderColor};
          }
          #bpl-tab-${id} .single-bpl-tab:last-child{
            border-right:0px
          }
          #bpl-tab-${id} .dynamic-${id}.single-bpl-tab p {
              margin: 0;
              padding: ${paddingY}px ${paddingX}px;
            }
          #bpl-tab-${id} .single-bpl-tab-hover:hover {
            color: ${hoverColor};
            background: ${hoverBg};
          }
        `}
      </style>
      <div style={style} id={`bpl-tab-${id}`} className={`bpl-tab ${className}`}>
        {options.map((tab, i) => (
          <div key={i} onClick={() => onChange(tab.value)} className={`dynamic-${id} single-bpl-tab ${value === tab.value ? "isActive" : "single-bpl-tab-hover"}`}>
            <p>{tab.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

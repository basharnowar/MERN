import { useState } from "react";



const Tabs = (props) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
    <div>
    <h1>Tabs</h1>
    <div>
        {props.tabs.map((tab, index) => (
        <button key={index} onClick={() => setActiveTab(index)}>
            {tab.label}
        </button>
        ))}
    </div>
    <div>{props.tabs[activeTab].content}</div>
    </div>
    );
};



export default Tabs;



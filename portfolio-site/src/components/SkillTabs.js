import React, { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";
import { FlowWrapper } from "./FlowWrapper";
import { buildGraphFromDefinitions } from "../utils/graphBuilder";

export function SkillTabs() {
    const categories = ["Frontend", "Backend", "Infrastructure", "Programming Languages", "Operating Systems"];
    const [activeTab, setActiveTab] = useState("Frontend");

    // Generate graphs from node definitions
    const graphs = React.useMemo(() => {
        const g = {};
        categories.forEach((cat) => {
            g[cat] = buildGraphFromDefinitions(cat);
        });
        return g;
    }, [categories]);

    return (
        <Tabs activeKey={activeTab} onSelect={setActiveTab} className="skills-tabs">
            {categories.map((cat) => (
                <Tab key={cat} eventKey={cat} title={cat}>
                    <div className="tab-content">{activeTab === cat && <FlowWrapper nodes={graphs[cat].nodes} edges={graphs[cat].edges} nodeTypes={graphs[cat].nodeTypes} />}</div>
                </Tab>
            ))}
        </Tabs>
    );
}

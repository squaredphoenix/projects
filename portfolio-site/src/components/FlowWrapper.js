import React from "react";
import ReactFlow, { Background, Controls, useReactFlow } from "reactflow";

export function FlowWrapper({ nodes, edges, nodeTypes }) {
    const reactFlowInstance = useReactFlow();

    // React.useEffect(() => {
    //     if (reactFlowInstance && nodes.length > 0) {
    //         // Calculate the bounds of all nodes to determine appropriate padding
    //         const bounds = nodes.reduce(
    //             (acc, node) => ({
    //                 minX: Math.min(acc.minX, node.position.x),
    //                 maxX: Math.max(acc.maxX, node.position.x),
    //                 minY: Math.min(acc.minY, node.position.y),
    //                 maxY: Math.max(acc.maxY, node.position.y),
    //             }),
    //             { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
    //         );

    //         const width = bounds.maxX - bounds.minX;
    //         const height = bounds.maxY - bounds.minY;

    //         // Use more padding for larger graphs
    //         const padding = Math.max(0.15, Math.min(0.3, (width + height) / 4000));

    //         setTimeout(() => reactFlowInstance.fitView({ padding }), 100);
    //     }
    // }, [reactFlowInstance, nodes]);

    return (
        <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView className="react-flow-background" minZoom={0.1} maxZoom={2}>
            <Background variant="none" />
            <Controls />
        </ReactFlow>
    );
}

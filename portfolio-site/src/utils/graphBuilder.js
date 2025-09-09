import React from "react";
import { FRONTEND_NODES, BACKEND_NODES, PROGRAMMING_NODES, OPERATING_SYSTEM_NODES, NODE_DEFINITIONS, INFRASTRUCTURE_NODES } from "../data/nodeDefinitions";
import { Handle, Position } from "reactflow";

// Custom node component with dynamic handles based on node definition
function CustomNode({ data }) {
    const handleStyle = {
        width: 8,
        height: 8,
        background: "#555",
        border: "2px solid #fff",
    };

    const getPosition = (pos) => {
        switch (pos) {
            case "top":
                return Position.Top;
            case "bottom":
                return Position.Bottom;
            case "left":
                return Position.Left;
            case "right":
                return Position.Right;
            default:
                return Position.Right;
        }
    };

    const getPositionStyle = (pos) => {
        switch (pos) {
            case "top":
                return { top: -4 };
            case "bottom":
                return { bottom: -4 };
            case "left":
                return { left: -4 };
            case "right":
                return { right: -4 };
            default:
                return { right: -4 };
        }
    };

    return (
        <div className="skill-node" style={data.style}>
            {/* Create handles only for the positions specified in node definition */}
            {data.sourceHandle && <Handle type="source" position={getPosition(data.sourceHandle)} id={data.sourceHandle} style={{ ...handleStyle, ...getPositionStyle(data.sourceHandle) }} />}
            {data.targetHandle && <Handle type="target" position={getPosition(data.targetHandle)} id={data.targetHandle} style={{ ...handleStyle, ...getPositionStyle(data.targetHandle) }} />}

            <div>{data.label}</div>
        </div>
    );
}

// Build graph from node definitions for a specific category
export function buildGraphFromDefinitions(category) {
    // Get the appropriate node set based on category
    let categoryNodeSet;
    switch (category) {
        case "Frontend":
            categoryNodeSet = FRONTEND_NODES;
            break;
        case "Backend":
            categoryNodeSet = BACKEND_NODES;
            break;
        case "Infrastructure":
            categoryNodeSet = INFRASTRUCTURE_NODES;
            break;
        case "Programming Languages":
            categoryNodeSet = PROGRAMMING_NODES;
            break;
        case "Operating Systems":
            categoryNodeSet = OPERATING_SYSTEM_NODES;
            break;
        default:
            // Fallback to filtering from all nodes for backward compatibility
            const categoryNodes = Object.values(NODE_DEFINITIONS).filter((node) => node.category === category);
            if (categoryNodes.length === 0) return { nodes: [], edges: [], nodeTypes: {} };
            categoryNodeSet = categoryNodes.reduce((acc, node) => {
                acc[node.id] = node;
                return acc;
            }, {});
    }

    const categoryNodes = Object.values(categoryNodeSet);
    if (categoryNodes.length === 0) return { nodes: [], edges: [], nodeTypes: {} };

    // Create React Flow nodes with custom node type and handle information
    const nodes = categoryNodes.map((nodeDef) => ({
        id: nodeDef.id,
        type: "custom",
        data: {
            label: nodeDef.label,
            sourceHandle: nodeDef.source,
            targetHandle: nodeDef.target,
            style: {
                width: 120,
                height: 50,
                backgroundColor: nodeDef.color,
                border: `2px solid ${nodeDef.color}`,
                color: "#ffffff",
            },
        },
        position: nodeDef.position,
    }));

    // Create edges based on connectsTo relationships with simplified handle positions
    const edges = [];
    categoryNodes.forEach((nodeDef) => {
        nodeDef.connectsTo.forEach((targetId, index) => {
            // Use the node's default source and target handle positions
            const sourceHandle = nodeDef.source || "right";
            const targetHandle = nodeDef.target || "left";

            // Only create edge if target node exists in this category
            const targetExists = categoryNodes.some((n) => n.id === targetId);
            if (targetExists) {
                edges.push({
                    id: `e-${nodeDef.id}-${targetId}-${index}`,
                    source: nodeDef.id,
                    target: targetId,
                    sourceHandle: sourceHandle,
                    targetHandle: targetHandle,
                    animated: true,
                    type: "smoothstep",
                    style: {
                        strokeWidth: 2,
                        stroke: nodeDef.color,
                    },
                    markerEnd: {
                        type: "arrow",
                        width: 20,
                        height: 20,
                        color: nodeDef.color,
                    },
                });
            }
        });
    });

    return { nodes, edges, nodeTypes: { custom: CustomNode } };
}

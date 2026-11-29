import type { ColorRepresentation, Vector3Tuple } from "three";

import type { DiagramId } from "../assets/text";

export type RGBHex = number;

export type Diagram = {
  id: DiagramId;
  size: Vector3Tuple;
  place: Vector3Tuple;
  color: ColorRepresentation;
  text?: "top" | "front";
  opacity?: number;
}


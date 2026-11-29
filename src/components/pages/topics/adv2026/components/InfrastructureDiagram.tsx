import { BlockDiagram } from "./BlockDiagram";

const VIRTUALIZER_HEIGHT = 1;

export const InfrastructureDiagram = () => (
  <BlockDiagram
    id="home"
    size={[20, 0.3, 22]}
    place={[0, 0, 0]}
    color="#FFB1CE"
  >
    <BlockDiagram
      id="rose"
      size={[9, VIRTUALIZER_HEIGHT, 12]}
      place={[-5, 0, 4]}
      color="#E9B7F5"
    >
      <BlockDiagram
        id="lxc-dev.s.f4n.dev"
        text="front"
        size={[8, VIRTUALIZER_HEIGHT, 5]}
        place={[0, 0.3, 3]}
        color="#ffffff"
      >
        <BlockDiagram
          id="dev.s.f4n.dev"
          size={[8, 3, 5]}
          place={[0, 0.3, 0]}
          color="#a8e5cc"
        />
      </BlockDiagram>
      <BlockDiagram
        id="lxc-rose.k3s.s.f4n.dev"
        text="front"
        size={[8, VIRTUALIZER_HEIGHT, 5]}
        place={[0, 0.3, -3]}
        color="#ffffff"
      >
        <BlockDiagram
          id="rose.k3s.s.f4n.dev"
          size={[8, 3, 5]}
          place={[0, 0.3, 0]}
          color="#e4c3ea"
        />
      </BlockDiagram>
    </BlockDiagram>
    <BlockDiagram
      id="hydrangea"
      size={[9, VIRTUALIZER_HEIGHT, 12]}
      place={[5, 0, 4]}
      color="#C3C4FF"
    >
      <BlockDiagram
        id="lxc-nas.s.f4n.dev"
        text="front"
        size={[8, VIRTUALIZER_HEIGHT, 5]}
        place={[0, 0.3, 3]}
        color="#ffffff"
      >
        <BlockDiagram
          id="nas.s.f4n.dev"
          size={[8, 3, 5]}
          place={[0, 0.3, 0]}
          color="#e3e5a8"
        />
      </BlockDiagram>
      <BlockDiagram
        id="lxc-hydrangea.k3s.s.f4n.dev"
        text="front"
        size={[8, VIRTUALIZER_HEIGHT, 5]}
        place={[0, 0.3, -3]}
        color="#ffffff"
      >
        <BlockDiagram
          id="hydrangea.k3s.s.f4n.dev"
          size={[8, 3, 5]}
          place={[0, 0.3, 0]}
          color="#e4c3ea"
        />
      </BlockDiagram>
    </BlockDiagram>
    <BlockDiagram
      id="anemone"
      size={[19, VIRTUALIZER_HEIGHT, 7]}
      place={[0, 0, -7]}
      color="#C3C4FF"
    >
      <BlockDiagram
        id="lxc-anemone.k3s.s.f4n.dev"
        text="front"
        size={[8, VIRTUALIZER_HEIGHT, 5]}
        place={[-5, 0.3, 0]}
        color="#ffffff"
      >
        <BlockDiagram
          id="anemone.k3s.s.f4n.dev"
          size={[8, 3, 5]}
          place={[0, 0.3, 0]}
          color="#e4c3ea"
        >
          <BlockDiagram
            id="lxc-plane-geometry"
            size={[18, 0, 13]}
            place={[5, 0.5, 4]}
            color="#ff0000"
            opacity={0}
            dummy
          >
            <BlockDiagram
              id="lxc-plane-1"
              size={[18, 0, 5]}
              place={[0, 0, 4]}
              color="#a8cee5"
              opacity={0.5}
            />
            <BlockDiagram
              id="lxc-plane-2"
              size={[8, 0, 8]}
              place={[-5, 0, -2.5]}
              color="#a8cee5"
              opacity={0.5}
            />
            <BlockDiagram
              id="user.a.f4n.dev"
              size={[4, 2, 3]}
              place={[-5.5, 0, -3.5]}
              color="#dddddd"
            />
            <BlockDiagram
              id="k3s.a.f4n.dev"
              size={[4, 2, 3]}
              place={[-5.5, 0, 0.5]}
              color="#dddddd"
            />
            <BlockDiagram
              id="vllm.s.f4n.dev"
              size={[4, 2, 3]}
              place={[-5.5, 0, 4.5]}
              color="#dddddd"
            />
            <BlockDiagram
              id="argocd.a.f4n.dev"
              size={[3, 2, 4]}
              place={[-1, 0, 4]}
              color="#dddddd"
            />
            <BlockDiagram
              id="iris.a.f4n.dev"
              size={[3, 2, 4]}
              place={[3, 0, 4]}
              color="#dddddd"
            />
            <BlockDiagram
              id="iris-api.a.f4n.dev"
              size={[3, 2, 4]}
              place={[7, 0, 4]}
              color="#dddddd"
            />
          </BlockDiagram>
        </BlockDiagram>
      </BlockDiagram>
      <BlockDiagram
        id="lxc-nemophila.s.f4n.dev"
        text="front"
        size={[8, VIRTUALIZER_HEIGHT, 5]}
        place={[5, 0.3, 0]}
        color="#ffffff"
      >
        <BlockDiagram
          id="nemopila.s.f4n.dev"
          size={[8, 3, 5]}
          place={[0, 0.3, 0]}
          color="#a8cee5"
        />
      </BlockDiagram>
    </BlockDiagram>
  </BlockDiagram>
);

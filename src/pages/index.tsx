import { memo, useEffect, useState } from "react"

const ClientUuid = memo(() => {
  "use client";
  const clientUuid = crypto.randomUUID();
  return <p suppressHydrationWarning>Client: {clientUuid}</p>;
})

export default function Home({serverUuid}: {serverUuid: string}) {
  const [edgeUuid, setEdgeUuid] = useState()
  const [nodeUuid, setNodeUuid] = useState()
  useEffect(() => {
    fetch('/api/node').then((response) => response.json()).then((data) => {
      setNodeUuid(data.uuid)
    })
    fetch('/api/edge').then((response) => response.json()).then((data) => {
      setEdgeUuid(data.uuid)
    })
  }, [])
  return (
    <>
      <ClientUuid />
      <p>Server: {serverUuid}</p>
      <p>Edge: {edgeUuid}</p>
      <p>Node: {nodeUuid}</p>
    </>
  );
}

export const getServerSideProps = async () => {
  const serverUuid = crypto.randomUUID();
  return {
    props: {
      serverUuid,
    },
  };
}

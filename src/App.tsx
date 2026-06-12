import { useEffect, useState } from "react";
import InviteCard from "./components/InviteCard";
import GeneratorForm from "./components/GeneratorForm";
import type { InviteData } from "./types";

export default function App() {
  const [inviteData, setInviteData] = useState<InviteData | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("name");
    
    if (name) {
      setInviteData({
        name,
        age: params.get("age") || undefined,
        inviterName: params.get("inviter") || undefined,
        when: params.get("when") || undefined,
        where: params.get("where") || undefined,
        rsvpBy: params.get("rsvp") || undefined,
        theme: params.get("theme") || undefined,
        primaryColor: params.get("color1") || undefined,
        accentColor: params.get("color2") || undefined,
        nameY: params.get("ny") ? parseInt(params.get("ny")!) : undefined,
        inviterY: params.get("iy") ? parseInt(params.get("iy")!) : undefined,
        detailsY: params.get("dy") ? parseInt(params.get("dy")!) : undefined,
      });
    }
  }, []);

  return (
    <div id="app-root">
      {inviteData ? (
        <InviteCard {...inviteData} />
      ) : (
        <GeneratorForm />
      )}
    </div>
  );
}


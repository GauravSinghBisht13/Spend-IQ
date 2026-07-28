import React from "react";
import Profile from "../../components/Profile";
import { requireAuth } from "../../../lib/auth-guard";

const page = async () => {
  const { user } = await requireAuth();
  console.log(user);

  return (
    <div>
      <Profile user={user} />
    </div>
  );
};

export default page;

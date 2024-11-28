import StaffClient from "@/components/pages/Staff";
import { fetchUserData } from "@/lib/discord/get_members";
import { Developers, Owner, StaffUsers } from "@/lib/list/list_ourteam";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: "Staff & Teams",
};

async function getData() {
  const owner = await fetchUserData(Owner.map((x) => x.id)).then((members) =>
    members.map((member) => member.user),
  );

  const dev = await fetchUserData(Developers.map((x) => x.id)).then((members) =>
    members.map((member) => member.user),
  );

  const staff = await fetchUserData(StaffUsers.map((x) => x.id)).then(
    (members) => members.map((member) => member.user),
  );

  return {
    dev,
    owner,
    staff,
  };
}

export default async function Staff() {
  const data = await getData();

  return <StaffClient {...data} />;
}

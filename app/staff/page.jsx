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
  const usersData = [...Developers, ...Owner, ...StaffUsers];

  const users = await fetchUserData(usersData.map((x) => x.id)).then(
    (members) => members.map((member) => member.user),
  );

  const dev = users.filter((user) => Developers.some((x) => x.id === user.id));
  const owner = users.filter((user) => Owner.some((x) => x.id === user.id));
  const staff = users.filter((user) =>
    StaffUsers.some((x) => x.id === user.id),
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

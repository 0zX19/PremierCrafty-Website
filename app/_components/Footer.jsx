import FooterClient from "@/components/pages/Footer";
import { CreateBy } from "@/lib/ListFooter/list_create_by";
import { getDataBot, getDataUser } from "@/lib/discord/getMemByIds";
import { Ourbots } from "@/lib/list_ourbot";

async function getData() {
  const userBot = await getDataBot(Ourbots.map((x) => x.id))
    .then((members) => members.map((member) => member.user))
    .then((users) => {
      return users.map((user) => {
        const data = Ourbots.find((x) => x.id === user.id);
        return {
          ...user,
          ...data,
        };
      });
    });

  const userCreateBy = await getDataUser(CreateBy.map((x) => x.id))
    .then((members) => members.map((member) => member.user))
    .then((users) => {
      return users.map((user) => {
        const data = CreateBy.find((x) => x.id === user.id);
        return {
          ...user,
          ...data,
        };
      });
    });

  return { userBot, userCreateBy };
}

export default async function FooterServer() {
  const { userBot, userCreateBy } = await getData();

  return (
    <footer className="...">
      {/* Other content */}
      <FooterClient userBot={userBot} userCreateBy={userCreateBy} />
      {/* Other content */}
    </footer>
  );
}

export default async (req, res) => {
  const data = [
    {
      id: 1,
      image: "/img/andri.jpg",
      name: "Andri Hermawan",
      description:
        "Hi there.",
      work: "Web Developer/Front End Developer",
      linkmedia: "https://instagram.com/andrih_19/",
      namemedia: "instagram",
      link: "https://discord.com/users/795708124442918913",
    },
    {
      id: 2,
      image: "/img/andri.jpg",
      name: "Andri Hermawan",
      description:
        "Hi there.",
      work: "Web Developer/Front End Developer",
      linkmedia: "https://instagram.com/andrih_19/",
      namemedia: "@andrih_19",
      link: "https://discord.com/users/795708124442918913",
    },
     {
      id: 3,
      image: "https://caoscrew.com/assets/images/team/KK.jpg",
      name: "Caos Crew",
      description:
        "A magnificent and valuable nft collection of 8888 pieces.",
      link: "https://caoscrew.com/",
    }
  ];
  res.status(200).json(data);
};

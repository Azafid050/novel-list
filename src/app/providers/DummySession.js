// Ini sementara kalau login GitHub error
export const getDummyUserSession = async () => {
  return {
    user: {
      name: "Azafid",
      email: "azafid@example.com",
      image: "https://avatars.githubusercontent.com/u/0000000?v=4",
    },
    collections: [
      { id: 1, title: "Romance Collection", totalNovels: 12 },
      { id: 2, title: "Fantasy Collection", totalNovels: 8 },
    ],
    comments: [
      { id: 1, novel: "Epic Adventure", text: "Seru banget!" },
      { id: 2, novel: "Love Story", text: "Bikin baper 😭" },
    ],
  };
};

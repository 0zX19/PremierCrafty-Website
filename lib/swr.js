import fetch from "isomorphic-unfetch";
import useSWR from "swr";

export default function SWR(url, interval = 1000) {
  return useSWR(
    url,
    (href) =>
      fetch(href, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        next: {
          revalidate: 30,
        },
      }).then((res) => res.json()),
    { refreshInterval: interval },
  );
}

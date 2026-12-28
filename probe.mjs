// Sends the requests a <Link> prefetch sends, one per segment.
const base = process.argv[2] ?? "https://vercel-next-host-param-segment-pref.vercel.app";

const pages = [
  ["a", "host"],
  ["b", "address"],
  ["c", "wildcard"],
];

for (const [folder, param] of pages) {
  for (const segment of ["/_tree", `/${folder}/$d$${param}/__PAGE__`]) {
    const response = await fetch(`${base}/${folder}/1`, {
      headers: {
        rsc: "1",
        "next-router-prefetch": "1",
        "next-router-segment-prefetch": segment,
      },
    });
    const type = response.headers.get("content-type").split(";")[0];
    console.log(response.status, type.padEnd(16), `/${folder}/[${param}]`.padEnd(14), segment);
  }
}

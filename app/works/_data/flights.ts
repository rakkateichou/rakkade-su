// Counted from about 57,000 airline route records, matching airports by name.
// Map positions are percentages of an 80 by 48 grid with two degrees per square.
type Stop = [
  name: string,
  x: number,
  y: number,
  viaAnotherStop: number,
  straightFromBeijing: 0 | 1,
  examples: string[],
];

export const lastStops: Stop[] = [
  ["Guangzhou", 58.3, 25.6, 110, 1, ["Hong Kong", "Singapore", "Sydney"]],
  ["Hong Kong", 58.7, 26.8, 95, 1, ["Dubai", "Kuala Lumpur", "Tokyo"]],
  ["Bangkok", 50.4, 35.7, 72, 1, ["Shanghai", "Guangzhou", "Seoul"]],
  ["Dubai", 22.1, 23.6, 60, 1, ["Bangkok", "Manila", "Jakarta"]],
  ["Singapore", 52.5, 48.5, 59, 1, ["Delhi", "Osaka", "Taipei"]],
  ["Doha", 19.8, 23.6, 49, 1, ["Ho Chi Minh City", "Hong Kong", "Singapore"]],
  ["Kuala Lumpur", 51.1, 47.2, 45, 1, ["Sydney", "Dubai", "Tokyo"]],
  ["Sydney", 82.0, 85.3, 23, 1, ["Kuala Lumpur", "Shanghai", "Bangkok"]],
  ["Jakarta", 54.2, 56.4, 22, 1, ["Guangzhou", "Seoul", "Manila"]],
  ["Johannesburg", 5.1, 77.2, 20, 1, ["Abu Dhabi", "Paris", "Doha"]],
  ["Melbourne", 78.0, 89.3, 19, 0, ["Jakarta", "Delhi", "Ho Chi Minh City"]],
  ["Bali", 59.5, 59.1, 15, 0, ["Shenzhen", "Osaka", "Taipei"]],
  ["Mauritius", 23.6, 71.2, 12, 1, ["London", "Frankfurt", "Johannesburg"]],
  ["Auckland", 96.8, 88.5, 12, 0, ["Los Angeles", "Honolulu", "San Francisco"]],
  ["Brisbane", 83.2, 78.5, 10, 0, ["Los Angeles", "Honolulu", "Hong Kong"]],
  ["Adelaide", 74.1, 86.4, 5, 0, ["Singapore", "Sydney", "Dubai"]],
  ["Cairns", 78.6, 67.6, 4, 0, ["Tokyo", "Osaka", "Hong Kong"]],
  ["Darwin", 69.3, 62.9, 3, 0, ["Manila", "Singapore", "Sydney"]],
  ["Lombok", 60.2, 59.2, 3, 0, ["Kuala Lumpur", "Jakarta", "Singapore"]],
  ["Alice Springs", 71.2, 74.8, 1, 0, ["Sydney"]],
];

export const beijing = { x: 60.4, y: 8.2 };
export const perth = { x: 60.0, y: 83.2 };

/** Airports you can reach from each city with at most two flights. */
export const reach: [string, number][] = [
  ["Sydney", 1011],
  ["Melbourne", 868],
  ["Brisbane", 673],
  ["Perth", 555],
  ["Adelaide", 409],
];

export const land =
  "M0 0h59v1h-59zM0 1h5v1h-5zM6 1h8v1h-8zM16 1h42v1h-42zM0 2h4v1h-4zM10 2h4v1h-4zM16 2h40v1h-40zM61 2h1v1h-1zM0 3h15v1h-15zM16 3h38v1h-38zM60 3h1v1h-1zM0 4h2v1h-2zM3 4h12v1h-12zM17 4h32v1h-32zM51 4h1v1h-1zM53 4h1v1h-1zM60 4h1v1h-1zM4 5h47v1h-47zM53 5h2v1h-2zM58 5h3v1h-3zM8 6h42v1h-42zM53 6h1v1h-1zM56 6h4v1h-4zM8 7h42v1h-42zM55 7h1v1h-1zM0 8h6v1h-6zM7 8h44v1h-44zM0 9h14v1h-14zM15 9h36v1h-36zM0 10h7v1h-7zM8 10h7v1h-7zM17 10h33v1h-33zM0 11h16v1h-16zM20 11h29v1h-29zM0 12h8v1h-8zM9 12h11v1h-11zM24 12h24v1h-24zM50 12h1v1h-1zM0 13h9v1h-9zM10 13h9v1h-9zM26 13h8v1h-8zM36 13h10v1h-10zM0 14h9v1h-9zM10 14h8v1h-8zM26 14h6v1h-6zM37 14h6v1h-6zM0 15h10v1h-10zM11 15h6v1h-6zM26 15h5v1h-5zM37 15h7v1h-7zM50 15h1v1h-1zM0 16h10v1h-10zM11 16h4v1h-4zM27 16h3v1h-3zM39 16h6v1h-6zM50 16h1v1h-1zM0 17h13v1h-13zM27 17h3v1h-3zM39 17h6v1h-6zM0 18h16v1h-16zM28 18h2v1h-2zM42 18h2v1h-2zM51 18h2v1h-2zM0 19h15v1h-15zM28 19h1v1h-1zM39 19h1v1h-1zM42 19h1v1h-1zM52 19h1v1h-1zM0 20h15v1h-15zM30 20h1v1h-1zM40 20h1v1h-1zM51 20h2v1h-2zM0 21h14v1h-14zM40 21h2v1h-2zM47 21h2v1h-2zM0 22h13v1h-13zM39 22h1v1h-1zM41 22h1v1h-1zM46 22h3v1h-3zM0 23h12v1h-12zM39 23h2v1h-2zM44 23h5v1h-5zM50 23h2v1h-2zM0 24h11v1h-11zM40 24h2v1h-2zM45 24h4v1h-4zM50 24h1v1h-1zM56 24h1v1h-1zM0 25h10v1h-10zM41 25h2v1h-2zM46 25h2v1h-2zM50 25h1v1h-1zM56 25h5v1h-5zM0 26h10v1h-10zM42 26h1v1h-1zM49 26h1v1h-1zM58 26h5v1h-5zM0 27h10v1h-10zM43 27h4v1h-4zM59 27h5v1h-5zM0 28h10v1h-10zM46 28h1v1h-1zM52 28h1v1h-1zM62 28h2v1h-2zM0 29h10v1h-10zM0 30h10v1h-10zM14 30h1v1h-1zM55 30h3v1h-3zM61 30h1v1h-1zM0 31h10v1h-10zM13 31h2v1h-2zM53 31h5v1h-5zM60 31h3v1h-3zM0 32h9v1h-9zM12 32h3v1h-3zM52 32h11v1h-11zM0 33h8v1h-8zM12 33h3v1h-3zM50 33h13v1h-13zM0 34h8v1h-8zM12 34h3v1h-3zM48 34h17v1h-17zM0 35h8v1h-8zM12 35h2v1h-2zM47 35h18v1h-18zM0 36h7v1h-7zM13 36h1v1h-1zM47 36h19v1h-19zM0 37h7v1h-7zM47 37h20v1h-20zM0 38h6v1h-6zM47 38h20v1h-20zM0 39h5v1h-5zM48 39h19v1h-19zM0 40h4v1h-4zM48 40h5v1h-5zM57 40h9v1h-9zM0 41h1v1h-1zM48 41h1v1h-1zM59 41h7v1h-7zM60 42h5v1h-5zM77 42h2v1h-2zM61 43h3v1h-3zM77 43h2v1h-2zM63 44h1v1h-1zM76 44h1v1h-1zM63 45h1v1h-1zM75 45h1v1h-1zM74 46h2v1h-2z";

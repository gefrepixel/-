# GeFRe მასალის ფორმატი — v1

ერთი UTF-8 JSON ფაილი გაფართოებით .gefre, მაქსიმუმ 6 MiB (კომპაქტური JSON).
აუცილებელი ველები: format="gefre-material", version=1, id (უცვლელი ASCII ID), path (კატეგორიების მასივი), title, number, mode, blocks.
ბლოკი: id (უცვლელი, უნიკალური მასალის შიგნით), type, text, stream (true ან false).
ბლოკების ტიპები: heading, text, formula (Unicode ტექსტური ფორმულა), image (src = data:image/png|jpeg|webp;base64,...; text = აღწერა), list (თითო ელემენტი ახალ ხაზზე), table (რიგები ახალ ხაზზე, სვეტები | ნიშნით), details (title + text), venn (a და b — ტექსტური მნიშვნელობების მასივები; text = აღწერა), link (url = HTTPS), video (url = პირდაპირი HTTPS ვიდეო).
არ ჩასვათ HTML/JS-ის ბლოკები ან კოდი; ინტერაქტივები მხოლოდ მხარდაჭერილი ტიპებით.

ეროვნულების 1.3-ის ჩონჩხი (სასწავლო ტექსტი ჯერ არ არის შეთანხმებული):
- id: national-algebra-01-full-1-3
- path: ["ზუსტი მეცნიერებები","მათემატიკა","ეროვნულები","algebra-01"]
- number: "1.3"
- title: "სიმრავლის განმარტება"
- mode: "full"
- blocks: დამტკიცებული ბლოკები.
1.4/1.5-ში შესაბამისად იცვლება ნომერი და ID.
სხვა საგნის მასალას მიეცი უცვლელი უნიკალური ID და შესაბამისი არსებული კატეგორიის გზა.

## V2.2 – exercise
Exercise blocks are automatically indexed after material publication. Example:

    {"id":"q1","type":"exercise","text":"რამდენია 2 + 2?","kind":"choice","options":["3","4","5"],"correct":1,"solution":"2 + 2 = 4","stream":false}

correct is a zero-based option index. Other kinds: input with accepted (array of accepted answer strings), and open with optional solution (no automatic grading). All kinds accept an optional embedded PNG/JPEG/WebP src and alt. Existing version 1 material IDs and layouts stay compatible.

# Fastest Bulk IBAN Checksum Validator in Node

Single-pass byte scanner in `main.mjs`: strips spaces, uppercases ASCII,
validates ISO 13616 shape/length, and computes mod-97 incrementally with
the first four characters deferred to the end. No BigInt, no regex, one
buffered write.

Run: `node main.mjs < sample.txt`

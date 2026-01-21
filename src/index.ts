// Entry point for Ranker-TS-Port

export function main() {
  console.log('Hello from Ranker-TS-Port!')
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main()
}

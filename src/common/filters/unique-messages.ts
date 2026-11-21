export class UniqueMessages {
  private static map: Record<string, string> = {};

  static register(m: Record<string, string>) {
    Object.assign(UniqueMessages.map, m);
  }

  static get(constraint?: string) {
    return (
      (constraint && UniqueMessages.map[constraint]) ||
      'A record with the same unique value already exists'
    );
  }
}
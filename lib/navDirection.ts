type Direction = "forward" | "back";

let _direction: Direction = "forward";

export const getNavDirection = (): Direction => _direction;
export const setNavDirection = (d: Direction) => { _direction = d; };

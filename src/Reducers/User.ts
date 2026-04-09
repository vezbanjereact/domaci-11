interface UserState {
  username: string;
  money: number;
  isUserCreated: boolean;
}

export const initialState: UserState = {
  username: "",
  money: 0,
  isUserCreated: false,
};

type UserAction =
  | { type: "SET_USERNAME"; payload: { username: string } }
  | { type: "SET_MONEY"; payload: { money: number } }
  | { type: "SET_USER_CREATED"; payload: { isUserCreated: boolean } };

export const userReducer = (
  state: UserState = initialState,
  action: UserAction,
): UserState => {
  switch (action.type) {
    case "SET_USERNAME":
      return { ...state, username: action.payload.username };

    case "SET_MONEY":
      return { ...state, money: action.payload.money };

    case "SET_USER_CREATED":
      return { ...state, isUserCreated: action.payload.isUserCreated };

    default:
      return state;
  }
};

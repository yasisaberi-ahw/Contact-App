export const contactReducer = (state, action) => {
  switch (action.type) {
    case "SET_CONTACTS":
      return { ...state, contacts: action.payload };
    case "ADD_CONTACT":
      return { ...state, contacts: [...state.contacts, action.payload] };
    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case "DELETE_CONTACT":
      return { ...state, contacts: state.contacts.filter((c) => c.id !== action.payload) };
    case "DELETE_MULTIPLE":
      return { ...state, contacts: state.contacts.filter((c) => !action.payload.includes(c.id)) };
    case "SET_EDITING":
      return { ...state, editingContact: action.payload };
    default:
      return state;
  }
};

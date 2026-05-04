
import { configureStore } from '@reduxjs/toolkit'
import modalReducer from './modalReducer/modalReducer'
 const store = configureStore({
    reducer: {
        modal:modalReducer,
    },
  })

  export default store
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"


export const sharePostThunk = createAsyncThunk("postsSlice/sharePostThunk", async (postData, { rejectWithValue }) => {
    try {
        const myResult = await axios.post("https://postit-server-76hf.onrender.com/addPost", postData)
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const getPostsThunk = createAsyncThunk("postsSlice/getPostsThunk", async (_, { rejectWithValue }) => {
    try {
        const myResult = await axios.get("https://postit-server-76hf.onrender.com/allPosts")
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const getActiveUsersThunk = createAsyncThunk("postsSlice/getActiveUsersThunk", async (_, { rejectWithValue }) => {
    try {
        const myResult = await axios.get("https://postit-server-76hf.onrender.com/activeUsers")
        return (myResult.data)

    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})



const initialState = {
    posts: [], // details from posts collection and user collection
    message: null, // message or server response message if any
    isLoading: false,
    isError: false,
    isSuccess: false,

    active: [],
    isActiveLoading: false,
    isActiveError: false,
    isActiveSuccess: false
}

const postsSlice = createSlice(
    {
        name: "postsSlice",
        initialState,
        reducers: {},
        extraReducers:
            (builder) => {
                // Add async thunk cases here 
                builder
                    
                    // active users
                    .addCase(getActiveUsersThunk.pending, (state, action) => {
                        state.isActiveLoading = true
                        state.isActiveError = false
                        state.isActiveSuccess = false
                    })
                    .addCase(getActiveUsersThunk.fulfilled, (state, action) => {
                        state.isActiveLoading = false
                        state.isActiveSuccess = true
                        state.active = action.payload.allActiveUsers
                    })
                    .addCase(getActiveUsersThunk.rejected, (state, action) => {
                        state.isActiveLoading = false
                        state.isActiveError = true
                    })


                    // all posts
                    .addCase(getPostsThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(getPostsThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.posts = action.payload.allPosts;
                        state.message = action.payload.message;
                    })
                    .addCase(getPostsThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })


                    // add posts
                    .addCase(sharePostThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(sharePostThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.message = action.payload.message;
                    })
                    .addCase(sharePostThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })

            }
    }
)

// export const {  } = userSlice.actions
export default postsSlice.reducer

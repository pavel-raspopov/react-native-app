import {
  Account,
  Avatars,
  Client,
  Databases,
  ID,
  ImageGravity,
  Query,
  Storage,
} from "react-native-appwrite";
import { UploadFormType } from "@/app/(tabs)/create";
import * as ImagePicker from "expo-image-picker";

export const config = {
  endpoint: "https://cloud.appwrite.io/v1",
  platform: "com.paveltest.aora",
  projectId: "6702b9db00112ccd7ed2",
  databaseId: "6702be4f0039c7521856",
  userCollectionId: "6702be97003db18e1e67",
  videoCollectionId: "6702bee6001452abfea0",
  storageId: "6702c7ce0002f7b0fe6f",
};

const {
  endpoint,
  platform,
  projectId,
  databaseId,
  userCollectionId,
  videoCollectionId,
  storageId,
} = config;

export type FileType = {
  name: string;
  type: string;
  size: number;
  uri: string;
};

const client = new Client();
client.setEndpoint(endpoint).setProject(projectId).setPlatform(platform);

const account = new Account(client);
const avatars = new Avatars(client);
const databases = new Databases(client);
const storage = new Storage(client);

export const createUser = async (
  email: string,
  password: string,
  username: string,
) => {
  try {
    const newAccount = await account.create(
      ID.unique(),
      email,
      password,
      username,
    );

    if (!newAccount) throw Error;

    const avatarUrl = avatars.getInitials(username);

    await signIn(email, password);

    const newUser = await databases.createDocument(
      databaseId,
      userCollectionId,
      ID.unique(),
      {
        accountId: newAccount.$id,
        email,
        username,
        avatar: avatarUrl,
      },
    );

    return newUser;
  } catch (e: any) {
    console.log(e);
    throw new Error(e);
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    const session = await account.createEmailPasswordSession(email, password);

    return session;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const getCurrentUser = async () => {
  try {
    const currentAccount = await account.get();

    if (!currentAccount) throw Error;

    const currentUser = await databases.listDocuments(
      databaseId,
      userCollectionId,
      [Query.equal("accountId", currentAccount.$id)],
    );

    if (!currentUser) throw Error;

    return currentUser.documents[0];
  } catch (e) {
    console.log(e);
  }
};

export const getAllPosts = async () => {
  try {
    const posts = await databases.listDocuments(databaseId, videoCollectionId, [
      Query.orderDesc("$createdAt"),
    ]);

    return posts.documents;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const getLatestPosts = async () => {
  try {
    const posts = await databases.listDocuments(databaseId, videoCollectionId, [
      Query.orderDesc("$createdAt"),
      Query.limit(7),
    ]);

    return posts.documents;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const searchPosts = async (query: string) => {
  try {
    const posts = await databases.listDocuments(databaseId, videoCollectionId, [
      Query.search("title", query),
    ]);

    return posts.documents;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const getUserPosts = async (userId: string) => {
  try {
    const posts = await databases.listDocuments(databaseId, videoCollectionId, [
      Query.equal("creator", userId),
      Query.orderDesc("$createdAt"),
    ]);

    return posts.documents;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const signOut = async () => {
  try {
    return await account.deleteSession("current");
  } catch (e: any) {
    throw new Error(e);
  }
};

export const getFilePreview = async (fileId: string, type: string) => {
  let fileUrl: URL;

  try {
    if (type === "video") {
      fileUrl = storage.getFileView(storageId, fileId);
    } else if (type === "image") {
      fileUrl = storage.getFilePreview(
        storageId,
        fileId,
        2000,
        2000,
        ImageGravity.Top,
        100,
      );
    } else {
      throw new Error(`Unsupported type ${type}`);
    }

    if (!fileUrl) throw new Error("No file URL found");

    return fileUrl;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const uploadFile = async (
  file: ImagePicker.ImagePickerAsset,
  type: string,
) => {
  if (!file) return;

  const asset = {
    name: file.fileName,
    type: file.mimeType,
    size: file.fileSize,
    uri: file.uri,
  } as FileType;

  try {
    const uploadedFile = await storage.createFile(
      storageId,
      ID.unique(),
      asset,
    );

    const fileUrl = await getFilePreview(uploadedFile.$id, type);

    return fileUrl;
  } catch (e: any) {
    throw new Error(e);
  }
};

export const createVideo = async (form: UploadFormType, userId: string) => {
  try {
    if (!form.thumbnail || !form.video) return;
    const [thumbnailUrl, videoUrl] = await Promise.all([
      uploadFile(form.thumbnail, "image"),
      uploadFile(form.video, "video"),
    ]);

    const newPost = await databases.createDocument(
      databaseId,
      videoCollectionId,
      ID.unique(),
      {
        title: form.title,
        thumbnail: thumbnailUrl,
        video: videoUrl,
        prompt: form.prompt,
        creator: userId,
      },
    );

    return newPost;
  } catch (e: any) {
    throw new Error(e);
  }
};

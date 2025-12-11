import { 
  collection, 
  addDoc, 
  updateDoc,
  deleteDoc,
  doc, 
  getDocs, 
  getDoc,
  query, 
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Collection names
const COLLECTIONS = {
  COURSES: 'courses',
  STUDENTS: 'students',
  GROUPS: 'groups',
  REVIEWS: 'reviews'
};

// Course Management
export const createCourse = async (courseName, accessCode, professorPassword, rubric) => {
  try {
    const courseRef = await addDoc(collection(db, COLLECTIONS.COURSES), {
      name: courseName,
      accessCode: accessCode,
      professorPassword: professorPassword,
      rubric: rubric,
      createdAt: Timestamp.now()
    });
    return { id: courseRef.id, success: true };
  } catch (error) {
    console.error('Error creating course:', error);
    return { success: false, error: error.message };
  }
};

export const updateCourseRubric = async (courseId, rubric) => {
  try {
    const courseRef = doc(db, COLLECTIONS.COURSES, courseId);
    await updateDoc(courseRef, {
      rubric: rubric,
      updatedAt: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating rubric:', error);
    return { success: false, error: error.message };
  }
};

export const getCourseByAccessCode = async (accessCode) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.COURSES), 
      where('accessCode', '==', accessCode)
    );
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return { success: false, error: 'Invalid access code' };
    }
    
    const courseDoc = querySnapshot.docs[0];
    return { 
      success: true, 
      course: { id: courseDoc.id, ...courseDoc.data() } 
    };
  } catch (error) {
    console.error('Error getting course:', error);
    return { success: false, error: error.message };
  }
};

export const getAllCourses = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTIONS.COURSES));
    const courses = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, courses };
  } catch (error) {
    console.error('Error getting courses:', error);
    return { success: false, error: error.message };
  }
};

// Student Management
export const addStudent = async (courseId, studentName) => {
  try {
    const studentRef = await addDoc(collection(db, COLLECTIONS.STUDENTS), {
      courseId: courseId,
      name: studentName,
      createdAt: Timestamp.now()
    });
    return { id: studentRef.id, success: true };
  } catch (error) {
    console.error('Error adding student:', error);
    return { success: false, error: error.message };
  }
};

export const addMultipleStudents = async (courseId, studentNames) => {
  try {
    const promises = studentNames.map(name => 
      addDoc(collection(db, COLLECTIONS.STUDENTS), {
        courseId: courseId,
        name: name.trim(),
        createdAt: Timestamp.now()
      })
    );
    await Promise.all(promises);
    return { success: true };
  } catch (error) {
    console.error('Error adding multiple students:', error);
    return { success: false, error: error.message };
  }
};

export const getStudentsByCourse = async (courseId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.STUDENTS),
      where('courseId', '==', courseId),
      orderBy('name')
    );
    const querySnapshot = await getDocs(q);
    const students = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, students };
  } catch (error) {
    console.error('Error getting students:', error);
    return { success: false, error: error.message };
  }
};

export const deleteStudent = async (studentId) => {
  try {
    await deleteDoc(doc(db, COLLECTIONS.STUDENTS, studentId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting student:', error);
    return { success: false, error: error.message };
  }
};

// Group Management
export const createGroup = async (courseId, groupName, studentIds) => {
  try {
    const groupRef = await addDoc(collection(db, COLLECTIONS.GROUPS), {
      courseId: courseId,
      name: groupName,
      studentIds: studentIds,
      createdAt: Timestamp.now()
    });
    return { id: groupRef.id, success: true };
  } catch (error) {
    console.error('Error creating group:', error);
    return { success: false, error: error.message };
  }
};

export const getGroupsByCourse = async (courseId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.GROUPS),
      where('courseId', '==', courseId)
    );
    const querySnapshot = await getDocs(q);
    const groups = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, groups };
  } catch (error) {
    console.error('Error getting groups:', error);
    return { success: false, error: error.message };
  }
};

export const updateGroup = async (groupId, groupName, studentIds) => {
  try {
    const groupRef = doc(db, COLLECTIONS.GROUPS, groupId);
    await updateDoc(groupRef, {
      name: groupName,
      studentIds: studentIds
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating group:', error);
    return { success: false, error: error.message };
  }
};

export const deleteGroup = async (groupId) => {
  try {
    await deleteDoc(doc(db, COLLECTIONS.GROUPS, groupId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting group:', error);
    return { success: false, error: error.message };
  }
};

// Review Management
export const submitReview = async (reviewData) => {
  try {
    const reviewRef = await addDoc(collection(db, COLLECTIONS.REVIEWS), {
      ...reviewData,
      submittedAt: Timestamp.now()
    });
    return { id: reviewRef.id, success: true };
  } catch (error) {
    console.error('Error submitting review:', error);
    return { success: false, error: error.message };
  }
};

export const getReviewsByCourse = async (courseId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.REVIEWS),
      where('courseId', '==', courseId)
    );
    const querySnapshot = await getDocs(q);
    const reviews = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, reviews };
  } catch (error) {
    console.error('Error getting reviews:', error);
    return { success: false, error: error.message };
  }
};

export const getReviewsByReviewee = async (courseId, revieweeId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.REVIEWS),
      where('courseId', '==', courseId),
      where('revieweeId', '==', revieweeId)
    );
    const querySnapshot = await getDocs(q);
    const reviews = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, reviews };
  } catch (error) {
    console.error('Error getting reviews by reviewee:', error);
    return { success: false, error: error.message };
  }
};

export const getReviewsByReviewer = async (courseId, reviewerId, groupId) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.REVIEWS),
      where('courseId', '==', courseId),
      where('reviewerId', '==', reviewerId),
      where('groupId', '==', groupId)
    );
    const querySnapshot = await getDocs(q);
    const reviews = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, reviews };
  } catch (error) {
    console.error('Error getting reviews by reviewer:', error);
    return { success: false, error: error.message };
  }
};

export const updateReview = async (reviewId, reviewData) => {
  try {
    const reviewRef = doc(db, COLLECTIONS.REVIEWS, reviewId);
    await updateDoc(reviewRef, {
      ...reviewData,
      updatedAt: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating review:', error);
    return { success: false, error: error.message };
  }
};


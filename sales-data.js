import { db } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

/*
  Automatic Alislamiah Sales connector.
  Expected structure:
  users/{uid}/sales/{type}/records/{recordId}
  types: customers, leads, opportunities, sales, activities
*/
export const SALES_TYPES = ["customers", "leads", "opportunities", "sales", "activities"];

export function watchSales(uid, onData, onError = console.error) {
  const data = Object.fromEntries(SALES_TYPES.map(k => [k, null]));
  const stops = [];

  SALES_TYPES.forEach(type => {
    const ref = collection(db, "users", uid, "sales", type, "records");
    const stop = onSnapshot(ref, snap => {
      data[type] = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      onData(
        structuredClone(data),
        {
          type,
          ready: SALES_TYPES.every(k => Array.isArray(data[k])),
          readyTypes: SALES_TYPES.filter(k => Array.isArray(data[k]))
        }
      );
    }, err => {
      // Keep type as empty array so the rest of the UI can still load
      data[type] = [];
      onError(type, err);
      onData(
        structuredClone(data),
        {
          type,
          ready: SALES_TYPES.every(k => Array.isArray(data[k])),
          readyTypes: SALES_TYPES.filter(k => Array.isArray(data[k])),
          error: true
        }
      );
    });
    stops.push(stop);
  });

  return () => stops.forEach(fn => fn());
}

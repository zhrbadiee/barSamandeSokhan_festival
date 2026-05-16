// // MobileSubmitBar.tsx
// "use client";

// import { Save } from "lucide-react";

// /*
//   Mobile fixed submit bar
//   Visible only on small screens
// */

// export default function MobileSubmitBar() {
//   return (
//     <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 md:hidden">
//       <button
//         type="submit"
//         className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-white"
//       >
//         <Save size={16} />
//         انتشار جشنواره
//       </button>
//     </div>
//   );
// }

/////new
"use client";

import { Save, Loader2 } from "lucide-react";
import { useFormContext } from "react-hook-form";

export default function MobileSubmitBar() {
  const {
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 md:hidden">
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-white disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Save size={16} />
        )}

        {isSubmitting ? "در حال انتشار..." : "انتشار جشنواره"}
      </button>
    </div>
  );
}

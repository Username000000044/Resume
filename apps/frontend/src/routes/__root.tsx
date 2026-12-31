import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient, trpc } from "#/utils/trpc";
import texturedPaper from "@/assets/textured-paper.webp";
import { TooltipProvider } from "#/components/ui/tooltip";
import { Toaster } from "#/components/ui/toast";

import "../styles.css";
import "@resume/renderer/styles.css";

export const Route = createRootRoute({
  loader: async () => {
    if (location.pathname === "/create/raw") return { templateList: [] };

    const templateList = await queryClient.query(
      trpc.templatesList.queryOptions(),
    );

    return { templateList };
  },
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <HeadContent />

        <div
          className="min-h-screen w-full bg-cover bg-fixed bg-no-repeat bg-top bg-[#ffffff]"
          style={{ backgroundImage: `url(${texturedPaper})` }}
        >
          <TooltipProvider>
            <Outlet />

            <Toaster />
          </TooltipProvider>
        </div>

        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>

      {/* <TanStackDevtools
				config={{
					position: "bottom-right",
				}}
				plugins={[
					{
						name: "TanStack Router",
						render: <TanStackRouterDevtoolsPanel />,
					},
				]}
			/> */}
    </>
  );
}

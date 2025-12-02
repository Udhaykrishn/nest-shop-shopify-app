import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { Outlet, useLoaderData, useRouteError } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";

import { authenticate } from "../shopify.server";
import { Suspense } from "react";

export const loader = async ({ request }: LoaderFunctionArgs) => {
	await authenticate.admin(request);

	// eslint-disable-next-line no-undef
	return { apiKey: process.env.SHOPIFY_API_KEY || "" };
};

export default function App() {
	const { apiKey } = useLoaderData<typeof loader>();

	return (
		<Suspense fallback={<>Loading...</>}>
			<AppProvider embedded apiKey={apiKey}>
				<s-app-nav>
					<s-link href="/app">Home</s-link>
					<s-link href="/app/announcement">Annoucement</s-link>
          <s-link href="/app/text">Text</s-link>
				</s-app-nav>
				<Outlet />
			</AppProvider>
		</Suspense>
	);
}

// Shopify needs React Router to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
	return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
	return boundary.headers(headersArgs);
};

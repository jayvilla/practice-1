import { NextResponse } from 'next/server';

interface ItemDetailRouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(
  request: Request,
  { params }: ItemDetailRouteProps
) {
  const { id } = await params;

  // TODO: Return single item by id
  // TODO: Handle errors and return appropriate status codes
  // TODO: Return 404 if item is not found
  return NextResponse.json({ item: null });
}

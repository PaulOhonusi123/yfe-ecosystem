import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const {
      personnel_id,
      password,
      full_name,
      department,
      tier,
      role_title,
      accessToken,
    } = await req.json();

    if (!personnel_id || !password || !full_name || !accessToken) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    // 1. Server-side Admin client (uses Service Role Key)
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    // 2. Verify the requester is actually logged in
    const {
      data: { user: requester },
      error: authErr,
    } = await supabaseAdmin.auth.getUser(accessToken);

    if (authErr || !requester) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 3. Verify the requester is Tier 1 or Tier 2 (Executive)
    const { data: requesterProfile } = await supabaseAdmin
      .from("profiles")
      .select("tier")
      .eq("id", requester.id)
      .single();

    if (!requesterProfile || ![1, 2].includes(requesterProfile.tier)) {
      return NextResponse.json(
        { error: "Only Tier 1 / Tier 2 executives can create staff." },
        { status: 403 }
      );
    }

    // 4. Convert Personnel ID into the hidden internal email
    const cleanId = personnel_id.trim().toUpperCase();
    const internalEmail = `${cleanId.toLowerCase()}@yfe.local`;

    // 5. Create the Auth user (auto-confirmed, no email needed)
    const { data: newUser, error: createErr } =
      await supabaseAdmin.auth.admin.createUser({
        email: internalEmail,
        password,
        email_confirm: true,
      });

    if (createErr) {
      return NextResponse.json({ error: createErr.message }, { status: 400 });
    }

    // 6. Insert the matching row into the profiles table
    const { error: profileErr } = await supabaseAdmin.from("profiles").insert({
      id: newUser.user.id,
      personnel_id: cleanId,
      full_name: full_name.trim(),
      department: department || "Engineering",
      tier: Number(tier) || 3,
      role_title: role_title || "Staff Engineer",
      email: internalEmail,
    });

    if (profileErr) {
      return NextResponse.json({ error: profileErr.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      personnel_id: cleanId,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}